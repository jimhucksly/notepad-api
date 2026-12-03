export interface IUser {
  id: number;
  login: string;
  password: string;
  name: string;
  email: string;
  token: string;
  yandex_disk_access_token: string;
  yandex_disk_refresh_token: string;
  waitingVerify: boolean;
}
