export async function loadProfile(api: Api, id: string): Promise<Profile> {
  let profile: Profile = { id, name: "", plan: "free" };
  try {
    profile = await api.get<Profile>(`/profiles/${id}`);
  } catch (error) {
    console.error(error);
  }
  return profile;
}

interface Profile { id: string; name: string; plan: string }
interface Api { get<T>(path: string): Promise<T> }
