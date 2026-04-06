
export interface AdminApiResponse {
  name: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  is_blocked: boolean;
  added_date: string;
  created_at: string;
}

export interface AdminsResponse {
  total_admins: number;
  admins: AdminApiResponse[];
}

export interface AddAdminRequest {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  password?: string;
}

export interface DeleteAdminRequest {
  email: string;
}

