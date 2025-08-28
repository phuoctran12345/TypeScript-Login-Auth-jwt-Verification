import mongoose, { Schema, Document, Model } from 'mongoose';

export interface OTPVerificationToken {
  otp: string;
  expires: Date;
}

export interface VerificationToken {
  token: string;
  expires: Date;
}

export interface UserDocument extends Document {
  email: string;
  password: string;
  isVerified: boolean;
  otpVerificationToken?: OTPVerificationToken;
  verificationToken?: VerificationToken;
}

const UserSchema: Schema<UserDocument> = new Schema<UserDocument>({
  email: {
    type: String,
    unique: true,
    required: true,
    trim: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: true,
  },
  isVerified: {
    type: Boolean,
    default: false,
  },
  otpVerificationToken: {
    otp: { type: String },
    expires: { type: Date },
  },
  verificationToken: {
    token: { type: String },
    expires: { type: Date },
  },
});

export const UserModel: Model<UserDocument> =
  mongoose.models.User || mongoose.model<UserDocument>('User', UserSchema);


