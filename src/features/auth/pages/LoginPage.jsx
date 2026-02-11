import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { loginUser, clearError } from '../slices/authSlice';
import { useForm } from '@hooks/useForm';
import { AuthLayout } from '@layouts/AuthLayout/AuthLayout';
import { FormField } from '@components/common/FormField/FormField';
import { Button } from '@components/common/Button/Button';
import { ROLE_HOME_PATHS } from '@constants/roles';
import styles from './LoginPage.module.css';

const validate = (values) => {
  const errors = {};
  if (!values.email) errors.email = 'Email is required';
  if (!values.password) errors.password = 'Password is required';
  return errors;
};

export default function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { isLoading, error } = useSelector((state) => state.auth);
  const { values, errors, touched, handleChange, handleBlur, handleSubmit } = useForm({ email: '', password: '' }, validate);

  const onSubmit = handleSubmit(async (formValues) => {
    const result = await dispatch(loginUser(formValues));
    if (loginUser.fulfilled.match(result)) {
      const role = result.payload.user?.role;
      const from = location.state?.from?.pathname || ROLE_HOME_PATHS[role] || '/';
      navigate(from, { replace: true });
    }
  });

  return (
    <AuthLayout>
      <div className={styles.container}>
        <h2 className={styles.title}>Welcome back</h2>
        <p className={styles.subtitle}>Sign in to your account</p>

        {error && <div className={styles.errorBanner} onClick={() => dispatch(clearError())}>{error}</div>}

        <form onSubmit={onSubmit} className={styles.form}>
          <FormField label="Email" name="email" type="email" value={values.email} onChange={handleChange} onBlur={handleBlur} error={errors.email} touched={touched.email} placeholder="Enter your email" required />
          <FormField label="Password" name="password" type="password" value={values.password} onChange={handleChange} onBlur={handleBlur} error={errors.password} touched={touched.password} placeholder="Enter your password" required />
          <Button type="submit" fullWidth isLoading={isLoading} size="lg">Sign In</Button>
        </form>
      </div>
    </AuthLayout>
  );
}
