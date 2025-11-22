const date = new Date();

const formattedDate = date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
});

export const AdminAcceptedTheRequrst = (name, id) => (`
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Request Approved</title>
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600&display=swap" rel="stylesheet" />
</head>

<body style="margin:0; font-family: 'Poppins', sans-serif; background: #eef3ff; font-size: 14px; color: #434343;">
  <div style="max-width: 700px; margin: 0 auto; padding: 45px 30px; background: #ffffff; border-radius: 20px; box-shadow: 0 4px 15px rgba(0,0,0,0.1);">

    <!-- Header -->
    <header style="text-align: center;">
      <img src="https://i.postimg.cc/VsBJryWc/Screenshot-from-2025-10-11-22-59-44-removebg-preview.png" 
           style="width:200px; height:140px;" alt="Logo" />

      <h2 style="margin-top: 10px; color: #1f1f1f; font-weight: 600;">
        Your Request Has Been Approved
      </h2>
      <h3 style="margin-top: 5px; color: #555; font-size: 15px;font-weight: 600;">
        Approved by Lumeno Administration Team
      </h3>
    </header>

    <!-- Body -->
    <main style="margin-top: 35px;">

      <p style="font-size: 16px;">
        Hello <strong>${name}</strong>,
      </p>

      <p style="font-size: 15px; line-height: 1.6; margin-top: 10px;">
        We are pleased to inform you that your request has been 
        <strong style="color:#28a745;">successfully approved</strong> by the Lumeno Admin Team.  
        Your submission was carefully reviewed, and all required checks have been completed.
      </p>

      <!-- Basic User Info -->
      <div style="margin-top: 20px; padding: 20px; background: #f5f8ff;
                  border-radius: 12px; border-left: 5px solid #4da3d8;">
        <p style="margin: 0; font-weight: 600; font-size: 16px;">Approval Details</p>

        <p style="margin-top: 12px; line-height: 1.7; font-size: 14px;">
          <strong>User Name:</strong> ${name}<br>
          <strong>User ID:</strong> ${id}<br>
          <strong>Date of Approval:</strong> ${formattedDate}<br>
          <strong>Status:</strong> <span style="color:#28a745; font-weight:600;">Approved</span>
        </p>
      </div>

      <!-- Static Admin Message -->
      <div style="margin-top: 25px; padding: 20px; background: #e9f7ff;
                  border-radius: 12px; border-left: 5px solid #499fb6;">
        <p style="margin: 0; font-weight: 600; font-size: 16px;">
          Message From Admin
        </p>

        <p style="margin-top: 12px; font-size: 15px; line-height: 1.7; color: #1f1f1f;">
          Your request has been thoroughly reviewed and approved by the Lumeno Administration Team.  
          You may now proceed with the next steps as per your requirement.  
          If any further verification or document submission is needed in the future, we will notify you promptly.
          <br><br>
          Thank you for your patience, cooperation, and trust in our system.
        </p>
      </div>

      <!-- What Next Section -->
      <section style="margin-top: 35px;">
        <h3 style="margin-bottom: 10px; font-size: 17px; color: #1f1f1f; font-weight: 600;">What Happens Next?</h3>

        <ul style="padding-left: 20px; line-height: 1.8; font-size: 14px; color: #555;">
          <li>You will receive further notifications if additional action is required.</li>
          <li>Your approved request will now reflect inside your Lumeno dashboard.</li>
          <li>You may proceed with related workflows, tasks, or integrations.</li>
          <li>If you have any confusion, our support team is ready to assist you.</li>
        </ul>
      </section>

      <!-- Support Box -->
      <div style="margin-top: 35px; padding: 20px; border-radius: 12px;
                  background: #f8faff; border: 1px solid #dfe8ff;">
        <p style="margin:0; font-size: 14px; color:#666;">
          If you believe this approval was made by mistake or if you need clarification,  
          please contact our support team immediately.
        </p>

        <p style="margin-top: 10px; font-size: 14px; color:#499fb6;">
          📧 support@lumeno.com  
          <br>📞 +91 98765 XXXX  
        </p>
      </div>
    </main>

    <!-- Footer -->
    <footer style="margin-top: 45px; text-align: center; font-size: 13px; color: #8c8c8c;">
      <p>Need help? Visit our 
        <a href="#" style="color: #499fb6; text-decoration: none;">Help Center</a>
      </p>
      <p style="margin-top: 10px;">© 2025 Lumeno. All rights reserved.</p>
    </footer>

  </div>
</body>
</html>
`);
