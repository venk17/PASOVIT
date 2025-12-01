import nodemailer from 'nodemailer';

const createTransporter = () => {
  return nodemailer.createTransporter({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
};

export const sendOrderConfirmation = async (order, userEmail) => {
  try {
    const transporter = createTransporter();

    const itemsList = order.items
      .map(item => `• ${item.name} (Size: ${item.size}) - Qty: ${item.quantity} - $${item.price}`)
      .join('\n');

    const mailOptions = {
      from: process.env.EMAIL_FROM,
      to: userEmail,
      subject: `Order Confirmation - Order #${order._id}`,
      text: `
Dear Customer,

Thank you for your order! We're excited to confirm that we've received your purchase.

ORDER DETAILS:
Order ID: ${order._id}
Order Date: ${new Date(order.orderDate).toLocaleDateString()}
Status: ${order.status}

ITEMS ORDERED:
${itemsList}

TOTAL AMOUNT: $${order.totalPrice.toFixed(2)}

Your order is being processed and you'll receive another email when it ships.

Thank you for shopping with PASOVIT Store!

Best regards,
PASOVIT Team
      `
    };

    await transporter.sendMail(mailOptions);
    console.log(`Order confirmation email sent to ${userEmail}`);
  } catch (error) {
    console.error('Error sending email:', error);
    throw new Error('Failed to send confirmation email');
  }
};