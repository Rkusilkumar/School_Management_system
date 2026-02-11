import { useForm } from '@hooks/useForm';
import { FormField } from '@components/common/FormField/FormField';
import { Button } from '@components/common/Button/Button';
import styles from './StudentForm.module.css';

const validate = (values) => {
  const errors = {};
  if (!values.firstName?.trim()) errors.firstName = 'First name is required';
  if (!values.lastName?.trim()) errors.lastName = 'Last name is required';
  if (!values.email?.trim()) errors.email = 'Email is required';
  if (!values.classId) errors.classId = 'Class is required';
  if (!values.gender) errors.gender = 'Gender is required';
  if (!values.dateOfBirth) errors.dateOfBirth = 'Date of birth is required';
  return errors;
};

const GENDER_OPTIONS = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'other', label: 'Other' },
];

export function StudentForm({ initialValues, classOptions = [], onSubmit, onCancel, isLoading }) {
  const defaults = { firstName: '', lastName: '', email: '', phone: '', classId: '', gender: '', dateOfBirth: '', address: '', parentName: '', parentPhone: '', ...initialValues };
  const { values, errors, touched, handleChange, handleBlur, handleSubmit } = useForm(defaults, validate);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <div className={styles.grid}>
        <FormField label="First Name" name="firstName" value={values.firstName} onChange={handleChange} onBlur={handleBlur} error={errors.firstName} touched={touched.firstName} required />
        <FormField label="Last Name" name="lastName" value={values.lastName} onChange={handleChange} onBlur={handleBlur} error={errors.lastName} touched={touched.lastName} required />
        <FormField label="Email" name="email" type="email" value={values.email} onChange={handleChange} onBlur={handleBlur} error={errors.email} touched={touched.email} required />
        <FormField label="Phone" name="phone" value={values.phone} onChange={handleChange} onBlur={handleBlur} error={errors.phone} touched={touched.phone} />
        <FormField label="Class" name="classId" type="select" options={classOptions} value={values.classId} onChange={handleChange} onBlur={handleBlur} error={errors.classId} touched={touched.classId} required />
        <FormField label="Gender" name="gender" type="select" options={GENDER_OPTIONS} value={values.gender} onChange={handleChange} onBlur={handleBlur} error={errors.gender} touched={touched.gender} required />
        <FormField label="Date of Birth" name="dateOfBirth" type="date" value={values.dateOfBirth} onChange={handleChange} onBlur={handleBlur} error={errors.dateOfBirth} touched={touched.dateOfBirth} required />
        <FormField label="Parent Name" name="parentName" value={values.parentName} onChange={handleChange} onBlur={handleBlur} error={errors.parentName} touched={touched.parentName} />
        <FormField label="Parent Phone" name="parentPhone" value={values.parentPhone} onChange={handleChange} onBlur={handleBlur} error={errors.parentPhone} touched={touched.parentPhone} />
      </div>
      <FormField label="Address" name="address" type="textarea" value={values.address} onChange={handleChange} onBlur={handleBlur} rows={3} />
      <div className={styles.actions}>
        <Button variant="secondary" type="button" onClick={onCancel}>Cancel</Button>
        <Button type="submit" isLoading={isLoading}>Save Student</Button>
      </div>
    </form>
  );
}
