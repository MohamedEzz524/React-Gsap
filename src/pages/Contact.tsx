import { Suspense, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import Fox from '../models/Fox';
import { Canvas } from '@react-three/fiber';
import Loader from '../components/loader';
import { useAlert } from '../hooks/useAlert';
import Alert from '../components/Alert';
const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [currentAnimation, setCurrentAnimation] = useState('idle');
  const formRef = useRef<HTMLFormElement>(null);

  const { alert, showAlert, hideAlert } = useAlert();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setCurrentAnimation('hit');
    emailjs
      .send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name,
          to_name: 'Mohamed',
          from_email: formData.email,
          to_email: 'mohamed@gmail.com',
          message: formData.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      )
      .then(() => {
        setIsLoading(false);
        setFormData({ name: '', email: '', message: '' });

        showAlert('Message sent successfully', 'success');

        // Wait for hit animation to complete before resetting to idle
        setTimeout(() => {
          setIsLoading(false);
          hideAlert();
          setCurrentAnimation('idle');
        }, 3000);
      })
      .catch((error) => {
        console.error(error);
        setCurrentAnimation('idle');
        setIsLoading(false);
        showAlert("i didn't receive the message", 'danger');
      });
  };

  const handleFocus = () => {
    if (!isLoading && currentAnimation !== 'hit') {
      setCurrentAnimation('walk');
    }
  };
  const handleBlur = () => {
    if (!isLoading && currentAnimation !== 'hit') {
      setCurrentAnimation('idle');
    }
  };

  return (
    <section className="max-container relative flex flex-col lg:flex-row">
      {alert.show && <Alert {...alert} />}
      <div className="flex min-w-[50%] flex-1 flex-col">
        <h1 className="head-text">Get in touch</h1>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="mt-14 flex w-full flex-col gap-7"
        >
          <label className="font-semibold text-gray-900" htmlFor="name">
            Name
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Mohamed"
              className="input"
              value={formData.name}
              onChange={handleChange}
              onFocus={handleFocus}
              onBlur={handleBlur}
            />
          </label>

          <label className="font-semibold text-gray-900" htmlFor="email">
            Email
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Mohamed@gmail.com"
              className="input"
              value={formData.email}
              onChange={handleChange}
              onFocus={handleFocus}
              onBlur={handleBlur}
            />
          </label>

          <label className="font-semibold text-gray-900" htmlFor="message">
            Message
            <textarea
              id="message"
              name="message"
              rows={4}
              className="textarea"
              placeholder="Enter your message"
              value={formData.message}
              onChange={handleChange}
              onFocus={handleFocus}
              onBlur={handleBlur}
            />
          </label>

          <button
            type="submit"
            className="btn"
            onFocus={handleFocus}
            onBlur={handleBlur}
            disabled={isLoading}
          >
            {isLoading ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>

      <div className="md-h-[550px] h-[350px] w-full lg:h-auto lg:w-1/2">
        <Canvas camera={{ position: [0, 0, 5], near: 0.1, far: 1000, fov: 75 }}>
          <directionalLight intensity={2.5} position={[0, 0, 1]} />
          <ambientLight intensity={0.5} />
          <Suspense fallback={<Loader />}>
            <Fox
              position={[0.5, 0.35, 0]}
              rotation={[12.6, -0.6, 0]}
              scale={[0.5, 0.5, 0.5]}
              currentAnimation={currentAnimation}
            />
          </Suspense>
        </Canvas>
      </div>
    </section>
  );
};

export default Contact;
