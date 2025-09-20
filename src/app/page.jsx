import Hero from '../components/Hero';
import Program from '../components/Program';
import Experts from '../components/Experts';
import RegisterForm from '../components/RegisterForm';

export default function Page() {
  return (
    <main>
      <Hero />
      <Program />
      <Experts />
      <RegisterForm />
      <footer className="footer">© {new Date().getFullYear()} Marine Health</footer>
    </main>
  );
}
