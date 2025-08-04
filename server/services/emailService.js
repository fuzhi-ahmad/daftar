const nodemailer = require('nodemailer')

// Create transporter (configure with your email service)
const createTransporter = () => {
  if (process.env.SENDGRID_API_KEY) {
    // SendGrid configuration
    return nodemailer.createTransporter({
      service: 'SendGrid',
      auth: {
        user: 'apikey',
        pass: process.env.SENDGRID_API_KEY
      }
    })
  } else {
    // Gmail configuration (for development)
    return nodemailer.createTransporter({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    })
  }
}

// Send welcome email
const sendWelcomeEmail = async (email, name) => {
  const transporter = createTransporter()

  const mailOptions = {
    from: process.env.FROM_EMAIL || 'noreply@myskill-clone.com',
    to: email,
    subject: 'Selamat datang di MySkill Clone!',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #3b82f6;">Selamat datang, ${name}!</h1>
        <p>Terima kasih telah bergabung dengan MySkill Clone. Kami senang Anda menjadi bagian dari komunitas pembelajaran kami.</p>
        <p>Dengan akun Anda, Anda dapat:</p>
        <ul>
          <li>Mengakses ribuan course berkualitas</li>
          <li>Mengikuti bootcamp intensif</li>
          <li>Mendapatkan mentoring 1-on-1</li>
          <li>Bergabung dengan komunitas learner</li>
        </ul>
        <p>Mulai perjalanan pembelajaran Anda sekarang!</p>
        <a href="${process.env.CLIENT_URL}" style="background-color: #3b82f6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">Mulai Belajar</a>
      </div>
    `
  }

  return transporter.sendMail(mailOptions)
}

// Send password reset email
const sendPasswordResetEmail = async (email, resetToken) => {
  const transporter = createTransporter()
  const resetUrl = `${process.env.CLIENT_URL}/auth/reset-password?token=${resetToken}`

  const mailOptions = {
    from: process.env.FROM_EMAIL || 'noreply@myskill-clone.com',
    to: email,
    subject: 'Reset Password - MySkill Clone',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #3b82f6;">Reset Password</h1>
        <p>Anda telah meminta untuk mereset password akun MySkill Clone Anda.</p>
        <p>Klik tombol di bawah ini untuk mereset password:</p>
        <a href="${resetUrl}" style="background-color: #3b82f6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">Reset Password</a>
        <p>Link ini akan berlaku selama 1 jam.</p>
        <p>Jika Anda tidak meminta reset password, abaikan email ini.</p>
      </div>
    `
  }

  return transporter.sendMail(mailOptions)
}

// Send email verification
const sendEmailVerification = async (email, verificationToken) => {
  const transporter = createTransporter()
  const verificationUrl = `${process.env.CLIENT_URL}/auth/verify-email?token=${verificationToken}`

  const mailOptions = {
    from: process.env.FROM_EMAIL || 'noreply@myskill-clone.com',
    to: email,
    subject: 'Verifikasi Email - MySkill Clone',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #3b82f6;">Verifikasi Email</h1>
        <p>Terima kasih telah mendaftar di MySkill Clone!</p>
        <p>Untuk melengkapi pendaftaran, silakan verifikasi email Anda dengan mengklik tombol di bawah ini:</p>
        <a href="${verificationUrl}" style="background-color: #10b981; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">Verifikasi Email</a>
        <p>Link ini akan berlaku selama 24 jam.</p>
      </div>
    `
  }

  return transporter.sendMail(mailOptions)
}

// Send course enrollment confirmation
const sendEnrollmentConfirmation = async (email, name, courseName) => {
  const transporter = createTransporter()

  const mailOptions = {
    from: process.env.FROM_EMAIL || 'noreply@myskill-clone.com',
    to: email,
    subject: `Enrollment Berhasil - ${courseName}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #3b82f6;">Enrollment Berhasil!</h1>
        <p>Halo ${name},</p>
        <p>Selamat! Anda telah berhasil mendaftar untuk course <strong>${courseName}</strong>.</p>
        <p>Anda dapat mulai belajar sekarang di dashboard Anda.</p>
        <a href="${process.env.CLIENT_URL}/dashboard" style="background-color: #3b82f6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">Buka Dashboard</a>
      </div>
    `
  }

  return transporter.sendMail(mailOptions)
}

module.exports = {
  sendWelcomeEmail,
  sendPasswordResetEmail,
  sendEmailVerification,
  sendEnrollmentConfirmation
}