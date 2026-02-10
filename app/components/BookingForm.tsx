'use client';

import React from 'react';
import { useForm } from '@mantine/form';
import toast from 'react-hot-toast';
import { Button } from '@mantine/core';
import FormInput from './FormInput';
import SectionWrapper from './SectionWrapper';
import type { BookingFormData } from '../booking';


import { createContext, useContext } from 'react';

const FormContext = createContext<any>(null);

export const useFormContext = () => {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error('useFormContext must be used within BookingForm');
  }
  return context;
};

const BookingForm: React.FC = () => {
  const form = useForm<BookingFormData>({
    validateInputOnBlur: true,
    initialValues: {
      sender: {
        fullName: '',
        mobileNumber: '',
        email: '',
      },
      receiver: {
        fullName: '',
        fullAddress: '',
      },
      package: {
        weight: 0,
        ratePerKg: 0,
        totalShippingCost: 0,
      },
    },

    validate: {
      sender: {
        fullName: (value) => (value.trim().length < 2 ? 'Name must be at least 2 characters' : null),
        mobileNumber: (value) => (/^\d{10}$/.test(value) ? null : 'Mobile number must be 10 digits'),
        email: (value) => {
          if (!value) return null;
          return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? null : 'Invalid email format';
        },
      },
      receiver: {
        fullName: (value) => (value.trim().length < 2 ? 'Name must be at least 2 characters' : null),
        fullAddress: (value) => (value.trim().length < 10 ? 'Address must be at least 10 characters' : null),
      },
      package: {
        weight: (value) => (value <= 0 ? 'Weight must be greater than 0' : null),
        ratePerKg: (value) => (value <= 0 ? 'Rate must be greater than 0' : null),
      },
    },
  });

  React.useEffect(() => {
    const weight = form.values.package.weight;
    const rate = form.values.package.ratePerKg;
    const total = weight * rate;
    
    if (!isNaN(total) && isFinite(total)) {
      form.setFieldValue('package.totalShippingCost', parseFloat(total.toFixed(2)));
    }
  }, [form.values.package.weight, form.values.package.ratePerKg]);

  const handleSubmit = (values: BookingFormData) => {
    const formattedData = {
      ...values,
      package: {
        ...values.package,
        totalShippingCost: parseFloat(values.package.totalShippingCost.toFixed(2)),
      },
      timestamp: new Date().toISOString(),
    };

    console.log('Booking Submitted:', formattedData);
    
   
    toast.success('Booking saved successfully!');

    form.reset();
  };

  const isFormValid = form.isValid();

  return (
    <FormContext.Provider value={form}>
      <form
        onSubmit={form.onSubmit(handleSubmit)}
        className="space-y-8"
      >
        
        <div className="space-y-6">
          <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
            {/* Sender Details */}
            <SectionWrapper title="Sender Details">
              <FormInput
                label="Full Name"
                name="sender.fullName"
                placeholder="Enter sender's full name"
                required
                type="text"
              />

              <FormInput
                label="Mobile Number"
                name="sender.mobileNumber"
                placeholder="Enter 10-digit mobile number"
                required
                type="text"
              />

              <FormInput
                label="Email"
                name="sender.email"
                placeholder="Enter email address (optional)"
                type="email"
              />
            </SectionWrapper>

          
            <SectionWrapper title="Receiver Details">
              <FormInput
                label="Full Name"
                name="receiver.fullName"
                placeholder="Enter receiver's full name"
                required
                type="text"
              />

              <FormInput
                label="Full Address"
                name="receiver.fullAddress"
                placeholder="Enter complete delivery address"
                required
                type="textarea"
              />
            </SectionWrapper>
          </div>

        
          <SectionWrapper title="Package Details">
            <div className="space-y-4">
              <FormInput
                label="Weight (kg)"
                name="package.weight"
                placeholder="Enter weight in kg"
                required
                type="number"
                min={0.1}
                step={0.1}
              />

              <FormInput
                label="Rate per kg (INR)"
                name="package.ratePerKg"
                placeholder="Enter rate per kg"
                required
                type="number"
                min={1}
                step={0.01}
              />

              <div className="space-y-2">
                <label className="block text-xs font-medium tracking-wide uppercase text-[var(--text-muted)]">
                  Total Shipping Cost (INR)
                </label>
                <div className="p-4 rounded-lg border border-slate-700/80 bg-[linear-gradient(135deg,rgba(15,23,42,0.95),rgba(30,64,175,0.4))] shadow-[0_16px_40px_rgba(15,23,42,0.85)]">
                  <p className="text-2xl font-semibold text-slate-50">
                    ₹{form.values.package.totalShippingCost.toFixed(2)}
                  </p>
                  <p className="text-xs text-[var(--text-muted)] mt-1">
                    Auto-calculated: Weight × Rate
                  </p>
                </div>
              </div>
            </div>
          </SectionWrapper>
        </div>

  
        <div className="flex justify-end">
          <Button
            type="submit"
            size="lg"
            disabled={!isFormValid}
            className={`px-8 py-2 rounded-lg font-medium shadow-[0_18px_45px_rgba(37,99,235,0.65)] transition-all duration-150 ${
              !isFormValid
                ? 'bg-slate-700/60 text-slate-400 cursor-not-allowed shadow-none'
                : 'bg-[radial-gradient(circle_at_top,_#38bdf8,_#2563eb)] hover:brightness-110'
            }`}
          >
            Submit Booking
          </Button>
        </div>
      </form>
    </FormContext.Provider>
  );
};

export default BookingForm;