import * as React from 'react';

interface ContactEmailTemplateProps {
  from_name: string;
  reply_to: string;
  message: string;
}

export function ContactEmailTemplate({
  from_name,
  reply_to,
  message
}: ContactEmailTemplateProps) {
  return (
    <div style={{
      fontFamily: 'Arial, sans-serif',
      maxWidth: '600px',
      margin: '0 auto'
    }}>
      <h2 style={{ color: '#333' }}>New Contact Form Message</h2>
      <div style={{
        backgroundColor: '#f9f9f9',
        padding: '20px',
        borderRadius: '8px',
        margin: '20px 0'
      }}>
        <p><strong>From:</strong> {from_name}</p>
        <p><strong>Email:</strong> {reply_to}</p>
        <p><strong>Message:</strong></p>
        <div style={{
          backgroundColor: 'white',
          padding: '15px',
          borderRadius: '4px',
          borderLeft: '4px solid #007bff'
        }}>
          {message.split('\n').map((line, index) => (
            <React.Fragment key={index}>
              {line}
              {index < message.split('\n').length - 1 && <br />}
            </React.Fragment>
          ))}
        </div>
      </div>
      <p style={{
        color: '#666',
        fontSize: '14px'
      }}>
        This message was sent from your portfolio website contact form.
      </p>
    </div>
  );
}
