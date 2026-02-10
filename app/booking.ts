export interface BookingFormData {
  sender: {
    fullName: string;
    mobileNumber: string;
    email: string;
  };
  receiver: {
    fullName: string;
    fullAddress: string;
  };
  package: {
    weight: number;
    ratePerKg: number;
    totalShippingCost: number;
  };
}

export interface FormInputProps {
  label: string;
  name: string;
  placeholder?: string;
  required?: boolean;
  type?: 'text' | 'number' | 'email' | 'textarea';
  min?: number;
  step?: number;
  disabled?: boolean;
}