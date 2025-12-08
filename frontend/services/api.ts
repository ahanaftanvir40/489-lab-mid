// API Service for Bangladesh Landmarks
const BASE_URL = 'https://labs.anontech.info/cse489/t3/api.php';
const IMAGE_BASE_URL = 'https://labs.anontech.info/cse489/t3/';

export interface ApiLandmark {
  id: string;
  title: string;
  lat: string;
  lon: string;
  image: string;
}

export interface CreateLandmarkRequest {
  title: string;
  lat: number;
  lon: number;
  image: File | Blob | string;
}

export interface UpdateLandmarkRequest {
  id: string;
  title: string;
  lat: number;
  lon: number;
  image?: File | Blob | string;
}

class ApiService {
  private baseUrl: string;

  constructor() {
    this.baseUrl = BASE_URL;
  }

  /**
   * Retrieve all landmarks
   */
  async getLandmarks(): Promise<ApiLandmark[]> {
    try {
      const response = await fetch(this.baseUrl, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      // Convert relative image paths to absolute URLs
      const landmarksWithFullImageUrls = Array.isArray(data) 
        ? data.map((landmark: ApiLandmark) => ({
            ...landmark,
            image: landmark.image.startsWith('http') 
              ? landmark.image 
              : `${IMAGE_BASE_URL}${landmark.image}`
          }))
        : [];
      
      return landmarksWithFullImageUrls;
    } catch (error) {
      console.error('Error fetching landmarks:', error);
      throw error;
    }
  }

  /**
   * Create a new landmark
   */
  async createLandmark(landmark: CreateLandmarkRequest): Promise<{ id: string }> {
    try {
      const formData = new FormData();
      formData.append('title', landmark.title);
      formData.append('lat', landmark.lat.toString());
      formData.append('lon', landmark.lon.toString());
      
      // Handle image upload
      if (landmark.image) {
        const imageUri = typeof landmark.image === 'string' ? landmark.image : '';
        
        if (imageUri) {
          const filename = imageUri.split('/').pop() || 'image.jpg';
          const match = /\.(\w+)$/.exec(filename);
          const type = match ? `image/${match[1]}` : 'image/jpeg';

          formData.append('image', {
            uri: imageUri,
            name: filename,
            type: type,
          } as any);
        }
      }

      const response = await fetch(this.baseUrl, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error creating landmark:', error);
      throw error;
    }
  }

  /**
   * Update an existing landmark
   */
  async updateLandmark(landmark: UpdateLandmarkRequest): Promise<any> {
    try {
      // For PUT requests with x-www-form-urlencoded
      const params = new URLSearchParams();
      params.append('id', landmark.id);
      params.append('title', landmark.title);
      params.append('lat', landmark.lat.toString());
      params.append('lon', landmark.lon.toString());

      const response = await fetch(this.baseUrl, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'Accept': 'application/json',
        },
        body: params.toString(),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error updating landmark:', error);
      throw error;
    }
  }

  /**
   * Delete a landmark (if endpoint exists)
   */
  async deleteLandmark(id: string): Promise<any> {
    try {
      const response = await fetch(`${this.baseUrl}?id=${id}`, {
        method: 'DELETE',
        headers: {
          'Accept': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error deleting landmark:', error);
      throw error;
    }
  }
}

export const apiService = new ApiService();
