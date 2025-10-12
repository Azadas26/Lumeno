const date = new Date();

const formattedDate = date.toLocaleDateString('en-GB', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
});



export const CHATBOT_MESSAGE_TEMPLATE = (name, message, id) => (`
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Chat Message</title>
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600&display=swap" rel="stylesheet" />
</head>
<body style="margin:0; font-family: 'Poppins', sans-serif; background: #f4f7ff; font-size: 14px; color: #434343;">
  <div style="max-width: 680px; margin: 0 auto; padding: 45px 30px; background: #ffffff; border-radius: 20px; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">

    <header style="text-align: center;">
     <img src="https://i.postimg.cc/VsBJryWc/Screenshot-from-2025-10-11-22-59-44-removebg-preview.png" style="width:200px;height:140px" alt="Logo"  />
      <h2 style="margin-top: 10px; color: #1f1f1f; font-weight: 600;">New Message from Your Chatbot</h2>
    </header>

    <main style="margin-top: 30px;">
      <p style="font-size: 16px;">
        From <strong>${name}</strong>,
      </p>

       <p style="font-size: 10px;">
        User ID : <strong>${id}</strong>,
      </p>

      <p style="font-size: 16px; margin-top: 15px;">
        You have received a new message via the chatbot can't handile. Please see the details below:
      </p>

      <div style="margin-top: 20px; padding: 20px; background: #f0f4ff; border-left: 5px solid #499fb6; border-radius: 10px;">
        <p style="margin: 0; font-weight: 500; font-size: 16px;">Message:</p>
        <p style="margin-top: 10px; font-size: 16px; font-weight: 600; color: #1f1f1f;">${message}</p>
      </div>

      <p style="margin-top: 30px; font-size: 14px; color: #8c8c8c;">
        This is an automated notification from Lumeno Chatbot.
      </p>
    </main>

    <footer style="margin-top: 40px; text-align: center; font-size: 14px; color: #8c8c8c;">
      <p>Need help? Visit our <a href="#" style="color: #499fb6; text-decoration: none;">Help Center</a> or contact support.</p>
      <p style="margin-top: 10px;">© 2025 Lumeno. All rights reserved.</p>
    </footer>

  </div>
</body>
</html>
`);
