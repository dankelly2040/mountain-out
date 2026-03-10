import { supabase } from "@/lib/supabase";

// Types matching the photo_feed view / photos table
export interface FeedPhoto {
  id: string;
  user_id: string;
  image_path: string;
  thumbnail_path: string;
  latitude: number | null;
  longitude: number | null;
  neighborhood: string | null;
  viewpoint_id: string | null;
  caption: string | null;
  is_visible_in_photo: boolean;
  created_at: string;
  // joined from profiles
  display_name: string;
  avatar_url: string | null;
  // aggregated
  summit_count: number;
}

export function getPhotoPublicUrl(path: string): string {
  const { data } = supabase.storage.from("photos").getPublicUrl(path);
  return data.publicUrl;
}

export async function fetchPhotos(): Promise<FeedPhoto[]> {
  const { data, error } = await supabase
    .from("photo_feed")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(50);

  if (error) throw error;
  return data ?? [];
}

export async function fetchPhotoById(
  id: string
): Promise<FeedPhoto | null> {
  const { data, error } = await supabase
    .from("photo_feed")
    .select("*")
    .eq("id", id)
    .single();

  if (error) return null;
  return data;
}

export async function fetchUserPhotos(userId: string): Promise<FeedPhoto[]> {
  const { data, error } = await supabase
    .from("photo_feed")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data ?? [];
}

export async function toggleSummit(
  photoId: string,
  userId: string
): Promise<{ summited: boolean }> {
  // Check if already summited
  const { data: existing } = await supabase
    .from("summits")
    .select("id")
    .eq("photo_id", photoId)
    .eq("user_id", userId)
    .single();

  if (existing) {
    await supabase
      .from("summits")
      .delete()
      .eq("photo_id", photoId)
      .eq("user_id", userId);
    return { summited: false };
  } else {
    await supabase
      .from("summits")
      .insert({ photo_id: photoId, user_id: userId });
    return { summited: true };
  }
}

export async function checkSummit(
  photoId: string,
  userId: string
): Promise<boolean> {
  const { data } = await supabase
    .from("summits")
    .select("id")
    .eq("photo_id", photoId)
    .eq("user_id", userId)
    .single();
  return !!data;
}

interface UploadPhotoParams {
  userId: string;
  imageUri: string;
  caption?: string;
  neighborhood?: string;
  viewpointId?: string;
  isVisibleInPhoto: boolean;
  latitude?: number;
  longitude?: number;
}

export async function uploadPhoto(params: UploadPhotoParams): Promise<string> {
  const {
    userId,
    imageUri,
    caption,
    neighborhood,
    viewpointId,
    isVisibleInPhoto,
    latitude,
    longitude,
  } = params;

  // Generate unique file path
  const ext = "jpg";
  const fileName = `${userId}/${Date.now()}.${ext}`;

  // Fetch the image as a blob
  const response = await fetch(imageUri);
  const blob = await response.blob();

  // Upload to storage
  const { error: uploadError } = await supabase.storage
    .from("photos")
    .upload(fileName, blob, {
      contentType: "image/jpeg",
      upsert: false,
    });

  if (uploadError) throw uploadError;

  // Insert photo record
  const { data, error: insertError } = await supabase
    .from("photos")
    .insert({
      user_id: userId,
      image_path: fileName,
      thumbnail_path: fileName,
      caption,
      neighborhood,
      viewpoint_id: viewpointId || null,
      is_visible_in_photo: isVisibleInPhoto,
      latitude: latitude || null,
      longitude: longitude || null,
    })
    .select("id")
    .single();

  if (insertError) throw insertError;
  return data.id;
}

export async function deletePhoto(photoId: string): Promise<void> {
  // Get the photo to find the storage path
  const { data: photo } = await supabase
    .from("photos")
    .select("image_path")
    .eq("id", photoId)
    .single();

  if (photo) {
    await supabase.storage.from("photos").remove([photo.image_path]);
  }

  await supabase.from("photos").delete().eq("id", photoId);
}

export async function updateProfile(
  userId: string,
  updates: {
    display_name?: string;
    bio?: string;
    avatar_url?: string;
    favorite_viewpoint_id?: string | null;
  }
): Promise<void> {
  const { error } = await supabase
    .from("profiles")
    .update(updates)
    .eq("id", userId);

  if (error) throw error;
}
