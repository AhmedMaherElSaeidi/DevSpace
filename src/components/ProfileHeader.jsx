export default function ProfileHeader({ name, title, image }) {
  return (
    <header>
      <img src={image} alt={name} />
      <h1>{name}</h1>
      <p>{title}</p>
    </header>
  );
}
