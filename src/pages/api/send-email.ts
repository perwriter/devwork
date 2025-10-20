import type { NextApiRequest, NextApiResponse } from 'next';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'POST') {
    const { name, email, subject, message } = req.body;

    // Basic validation
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ error: 'All fields are required.' });
    }

    // In a real application, you would integrate with an email service
    // like SendGrid, Mailgun, or AWS SES here.
    // For this example, we'll just simulate a success response.
    console.log('Received contact form submission:');
    console.log({ name, email, subject, message });

    // Simulate a successful email send
    return res.status(200).json({ message: 'Message sent successfully!' });
    
    // Example of a simulated error
    // return res.status(500).json({ error: 'Failed to send message. Please try again later.' });

  } else {
    // Handle any other HTTP method
    res.setHeader('Allow', ['POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
