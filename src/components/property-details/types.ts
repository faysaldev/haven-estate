export interface ScheduleViewingForm {
  name: string;
  email: string;
  phone: string;
  property_id: string;
  view_date: string;
  view_time: string;
}

export interface RequestInfoForm {
  name: string;
  email: string;
  phone: string;
  message: string;
  property_id: string;
}

export interface BookPropertyForm {
  name: string;
  email: string;
  phone: string;
  property: string;
  amount: number;
}
