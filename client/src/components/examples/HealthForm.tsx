import HealthForm from '../HealthForm';

export default function HealthFormExample() {
  return (
    <div className="p-8 bg-background max-w-2xl">
      <HealthForm onSubmit={(data) => console.log('Form submitted:', data)} />
    </div>
  );
}
