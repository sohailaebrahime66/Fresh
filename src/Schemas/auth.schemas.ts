import * as zod from "zod";
export const RegisterSchema = zod
  .object({
    name: zod
      .string("name must be a text")
      .nonempty("Name is required")
      .min(3, "min lenght is 3")
      .max(20, "Max lenght is 20"),
    email: zod.email("Invalid Email").nonempty("Email is required"),
    phone: zod
      .string()
      .nonempty("Phone is required")
      .regex(/^(\+20|0)?1[0-2,5][0-9]{8}$/, "Invalid Phone Number"),
    password: zod
      .string()
      .nonempty("Password is required")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/,
        "Must be at least 8 characters with numbers and symbols",
      ),
    rePassword: zod.string().nonempty("is required"),
    terms: zod.boolean().refine((val) => val === true, {
      message: "You must accept the terms and conditions",
    }),
  })
  .refine(
    (object) => {
      return object.password === object.rePassword;
    },
    {
      error: "password and repassword are not match !",
      path: ["rePassword"],
    },
  );

export type RegisterSchemaType = zod.infer<typeof RegisterSchema>;

export const LoginSchema = zod.object({
  email: zod.email("Invalid Email").nonempty("Email is required"),

  password: zod
    .string()
    .nonempty("Password is required")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/,
      "Must be at least 8 characters with numbers and symbols",
    ),
});

export type LoginSchemaType = zod.infer<typeof LoginSchema>;

export const ForgetPasswordSchema = zod.object({
  email: zod.email("Invalid Email").nonempty("Email is required"),
});

export type ForgetPasswordSchemaType = zod.infer<typeof ForgetPasswordSchema>;

export const VerfiyCodeSchema = zod.object({
  resetCode: zod.string("Reset code is required"),
});

export type VerfiyCodeSchemaType = zod.infer<typeof VerfiyCodeSchema>;

export const AddAdressSchema = zod.object({
  name: zod.string().nonempty("Name is required"),
  details: zod.string().nonempty("Details are required"),
  phone: zod.string().nonempty("Phone is required"),
  city: zod.string().nonempty("City is required"),
});

export type AddAdressSchemaType = zod.infer<typeof AddAdressSchema>;

export const CheckOutAddressSchema = zod.object({
  
  details: zod.string("Address details must be at least 10 characters").nonempty("Address details must be at least 10 characters"),
  phone: zod.string().nonempty("Please enter a valid Egyptian phone number"),
  city: zod.string("City name must be at least 2 characters").nonempty("City name must be at least 2 characters"),
});

export type CheckOutAddressSchemaType = zod.infer<typeof CheckOutAddressSchema>;

export const UserDataUpdateSchema = zod.object({
  name: zod.string().nonempty("Name is required"),
  email: zod.email("Invalid Email"),
  phone: zod.string(),
});

export type UserDataUpdateSchemaType = zod.infer<typeof UserDataUpdateSchema>;

export const ChangPasswordSchema = zod
  .object({
    currentPassword: zod.string().nonempty("Current Password is required"),
    password: zod
      .string()
      .nonempty("Password is required")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/,
        "Must be at least 8 characters with numbers and symbols",
      ),
    rePassword: zod.string().nonempty("is required"),
  })
  .refine(
    (object) => {
      return object.password === object.rePassword;
    },
    {
      error: "password and repassword are not match !",
      path: ["rePassword"],
    },
  );

export type ChangPasswordSchemaType = zod.infer<typeof ChangPasswordSchema>;



export const ReastPasswordSchema = zod.object({
  
  email: zod.email("Invalid Email"),
  newPassword: zod
      .string()
      .nonempty("Password is required")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/,
        "Must be at least 8 characters with numbers and symbols",
      ),

  
});

export type ReastPasswordSchemaType = zod.infer<typeof ReastPasswordSchema>;




export const ApplyUserCoupon = zod.object({
  couponName: zod.string(),
});

export type ApplyUserCouponType = zod.infer<typeof ApplyUserCoupon>;