export default function Home() {
  if (typeof window !== 'undefined') {
    window.location.replace('/menu.html');
  }
  return null;
}
