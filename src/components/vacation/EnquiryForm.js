'use client';

import React, { useState } from 'react';
import { REGISTRATION_FORM_URL } from '@/lib/registration';

// Short enquiry form for the vacation classes landing page.
// Posts to Netlify Forms: the form name below must match the hidden form-name field,
// and the markup must exist in the prerendered HTML for Netlify to register it.

const FORM_NAME = 'vacation-enquiry';

const phones = [
  { display: '95910 43381', tel: '+919591043381' },
  { display: '95380 01300', tel: '+919538001300' },
  { display: '98862 28821', tel: '+919886228821' },
  { display: '98806 10767', tel: '+919880610767' },
];

const fieldClass =
  'w-full rounded-xl border border-[#5D1528]/15 bg-white px-4 py-3 text-[#2a1119] placeholder:text-gray-400 focus:border-[#5D1528] focus:outline-none focus:ring-2 focus:ring-[#F3D03E]/60 transition';
const labelClass = 'block text-sm font-bold text-[#5D1528] mb-1.5';

const EnquiryForm = () => {
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [savedPhone, setSavedPhone] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus('sending');

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data).toString(),
      });
      if (!response.ok) throw new Error('Netlify Forms responded ' + response.status);
      setSavedPhone(String(data.get('phone') || ''));
      setStatus('success');
      form.reset();
    } catch (error) {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="bg-white rounded-3xl border border-[#5D1528]/10 shadow-xl p-7 md:p-10 text-center" aria-live="polite">
        <div className="w-14 h-14 mx-auto rounded-full bg-[#F3D03E] text-[#5D1528] flex items-center justify-center mb-5">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-serif font-bold text-[#5D1528] mb-3">Thank you. We have your details.</h3>
        <p className="text-gray-600 leading-relaxed">
          The admissions office will call you{savedPhone ? ' on ' + savedPhone : ''} about the summer
          vacation classes, timings and fee.
        </p>
        <p className="text-sm text-gray-500 mt-4">
          In a hurry? Call or WhatsApp{' '}
          <a href="tel:+919591043381" className="font-bold text-[#5D1528] hover:underline">
            95910 43381
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl border border-[#5D1528]/10 shadow-xl p-6 md:p-9">
      <form name={FORM_NAME} method="POST" data-netlify="true" onSubmit={handleSubmit}>
        <input type="hidden" name="form-name" value={FORM_NAME} />
        <p className="hidden">
          <label>
            Do not fill this out if you are a human:
            <input name="bot-field" tabIndex={-1} autoComplete="off" />
          </label>
        </p>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass} htmlFor="parent-name">
              Parent name
            </label>
            <input
              id="parent-name"
              name="parent-name"
              type="text"
              required
              autoComplete="name"
              placeholder="Your full name"
              className={fieldClass}
            />
          </div>

          <div>
            <label className={labelClass} htmlFor="phone">
              Phone number
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              inputMode="tel"
              autoComplete="tel"
              pattern="[+0-9 ]{10,16}"
              title="Enter a phone number with 10 to 15 digits"
              placeholder="10-digit mobile number"
              className={fieldClass}
            />
          </div>

          <div>
            <label className={labelClass} htmlFor="student-name">
              Student name
            </label>
            <input
              id="student-name"
              name="student-name"
              type="text"
              required
              placeholder="Your child's name"
              className={fieldClass}
            />
          </div>

          <div>
            <label className={labelClass} htmlFor="grade">
              Current grade
            </label>
            <select id="grade" name="grade" required defaultValue="" className={fieldClass}>
              <option value="" disabled>
                Select grade
              </option>
              {['Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10'].map((grade) => (
                <option key={grade} value={grade}>
                  {grade}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="submit"
          disabled={status === 'sending'}
          className="mt-6 w-full bg-[#5D1528] text-white font-bold py-4 rounded-xl shadow-lg hover:bg-[#4a1120] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {status === 'sending' ? 'Sending...' : 'Send my details'}
          {status !== 'sending' && (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          )}
        </button>

        <p className="text-xs text-gray-500 mt-3 text-center">
          We only use these details to call you about the summer program.
        </p>

        {status === 'error' && (
          <div role="alert" className="mt-4 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
            That did not go through. Please try again, or call{' '}
            <a href="tel:+919591043381" className="font-bold underline">
              95910 43381
            </a>
            .
          </div>
        )}
      </form>

      <div className="mt-7 pt-6 border-t border-[#5D1528]/10 grid sm:grid-cols-2 gap-4 text-sm">
        <div>
          <p className="font-bold text-[#5D1528] mb-1">Prefer the full application form?</p>
          <a
            href={REGISTRATION_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#8a2340] underline underline-offset-2 hover:text-[#5D1528] break-words"
          >
            Open the Google Form
          </a>
        </div>
        <div>
          <p className="font-bold text-[#5D1528] mb-1">Or call / WhatsApp</p>
          <p className="text-gray-600 leading-relaxed">
            {phones.map((phone, i) => (
              <React.Fragment key={phone.tel}>
                <a href={'tel:' + phone.tel} className="hover:text-[#5D1528] hover:underline whitespace-nowrap">
                  {phone.display}
                </a>
                {i < phones.length - 1 ? ', ' : ''}
              </React.Fragment>
            ))}
          </p>
        </div>
      </div>
    </div>
  );
};

export default EnquiryForm;
