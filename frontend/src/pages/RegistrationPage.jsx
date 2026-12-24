import RegistrationForm from '../components/RegistrationForm';

export default function RegistrationPage() {
  return (
    <section>
      <h1>Student Registration</h1>
      <RegistrationForm onRegistered={() => {}} />
    </section>
  );
}
