import { useState } from 'react';
import { ref, push } from 'firebase/database';
import { auth, database } from '../firebase-config';

function Contact() {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [contactStatus, setContactStatus] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    //function that saves contact information to Firebase
    async function submitContactForm(event) {
        event.preventDefault();

        if (!auth.currentUser) {
            setContactStatus('You must be looged in to submit a message.');
            return;
        }

        if(!email.trim() || !message.trim()) {
            setContactStatus('Please complete all fields.');
            return;
        }

        setContactStatus('Sending message...');
        setIsSubmitting(true);

        try {
            const CONTACT_SUBMISSIONS = ref(database, 'contactSubmissions');

            await push(CONTACT_SUBMISSIONS, {
                email: email.trim(),
                message: message.trim(),
                userId: auth.currentUser.uid,
                submittedAt: Date.now()
            });

            setContactStatus('Your message was submitted successfully!');
            setEmail('');
            setMessage('');
        } catch (error) {
            setContactStatus('Unable to send message: ' + error.message);
        } finally {
            setIsSubmitting(false);
        }
    }

    return(
        <>
            <section>
                <form className="contact" onSubmit={submitContactForm}>
                    <label htmlFor="email">Email:</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        required
                    />

                    <label htmlFor="message">Message:</label>
                    <textarea
                        id="message"
                        name="message"
                        value={message}
                        onChange={(event) => setMessage(event.target.value)}
                        rows={6}
                        required
                    />

                    <button
                        type="submit"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? 'Sending...' : 'Send Message'}
                    </button>
                </form>
                <p id="contactStatus" role="status" aria-live="polite">
                        {contactStatus}
                </p>
            </section>
        </>
    );
}

export default Contact;