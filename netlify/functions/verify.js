const https = require('https');

exports.handler = async function(event, context) {
  const username = event.queryStringParameters.user;
  
  if (!username) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: "Username is required" })
    };
  }

  try {
    // 1. User-ID anhand des Namens von Roblox abrufen
    const userId = await getUserId(username);
    if (!userId) {
      return { statusCode: 404, body: JSON.stringify({ error: "User not found" }) };
    }

    // 2. Profil-Bio (Description) von der Roblox Users API abrufen
    const bio = await getUserBio(userId);

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bio: bio })
    };

  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Failed to fetch from Roblox API" })
    };
  }
};

// Hilfsfunktion: Username zu ID
function getUserId(username) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify({ usernames: [username], excludeBannedUsers: true });
    const options = {
      hostname: 'users.roblox.com',
      path: '/v1/usernames/users',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': data.length
      }
    };

    const req = https.request(options, res => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(body);
          if (json.data && json.data.length > 0) {
            resolve(json.data[0].id);
          } else {
            resolve(null);
          }
        } catch (e) { reject(e); }
      });
    });
    req.on('error', err => reject(err));
    req.write(data);
    req.end();
  });
}

// Hilfsfunktion: Bio abrufen
function getUserBio(userId) {
  return new Promise((resolve, reject) => {
    https.get(`https://users.roblox.com/v1/users/${userId}`, res => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(body);
          resolve(json.description || "");
        } catch (e) { reject(e); }
      });
    }).on('error', err => reject(err));
  });
}