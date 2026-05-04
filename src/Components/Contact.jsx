import React from 'react';
import SectionHeading from './SectionHeading';
import ContactForm from './ContactForm';

   
const Contact = () => {
    return (
         <section id="contact" className="py-32 px-6 max-w-7xl mx-auto">
        <div className="relative rounded-[4rem] bg-linear-to-br from-indigo-900/20 to-violet-900/20 p-12 md:p-20 overflow-hidden border border-white/5">
          <div className="absolute top-0 right-0 w-100 h-100 bg-indigo-500/10 blur-[100px] rounded-full" />
          
          <div className="relative z-10 max-w-2xl">
            <SectionHeading title="Get In Touch" subtitle="Let's Talk" />
            <p className="text-xl text-gray-300 mb-12 leading-relaxed">
              Have a project in mind? Or just want to say hi? My inbox is always open.
            </p>
            
            <ContactForm></ContactForm>
          </div>
        </div>
      </section>
    );
};

export default Contact;