const profiles = {
  cristiano: {
    name: "Cristiano Ronaldo",
    bio: "Professional footballer",
    followers: "660M",
  },
  nike: {
    name: "Nike",
    bio: "Just do it",
    followers: "100M",
  },
  beyonce: {
    name: "Beyoncé",
    bio: "Singer and actress",
    followers: "150M",
  },
};
export default async function ProfilePage({ params }) {
  const { username } = await params;
  const profile = profiles[username];

  if (!profile) {
    return (
      <h1>User not found</h1>
    );
  }

  return (
    <main>
      <h1>@{username}</h1>    
      <h2>{profile.name}</h2>
      <p>Followers: {profile.followers}</p>
      <p>{profile.bio}</p>
    </main>
);
}
