export type User = {
  id: string;
  fullname: string;
  email: string;
  username: string | null;
  createdAt: Date | string | null;
  bio: string | null;
  phone: string | null;
};

type AuthResponse = {
  success: boolean;
  message: string;
};

export type AuthStore = {
  user: User | null;
  isLoading: boolean;
  error: string | null;
  isLoggingOut: boolean;
  hasFetchedUser: boolean;

  setUser: (user: User | null) => void;
  fetchUser: () => Promise<void>;

  register: (data: RegisterData) => Promise<AuthResponse>;
  login: (data: LoginData) => Promise<AuthResponse>;
  logout: () => Promise<AuthResponse>;
  changePassword: (data: ChangePasswordData) => Promise<AuthResponse>;
  editProfile: (data: EditProfileData) => Promise<AuthResponse>;
};

export type AuthMode = "register" | "login";

export type RegisterData = {
  fullname: string;
  email: string;
  username: string;
  password: string;
  confirmPassword: string;
};

export type LoginData = {
  email: string;
  password: string;
};

export type Modal = "profile" | "password" | "logout"

export type ChangePasswordData = {
  currentPassword: string;
  newPassword: string;
  confirmNewPassword: string;
}

export type EditProfileData = {
  fullname?: string;
  phoneNumber?: string;
  username?: string;
  bio?: string;
}