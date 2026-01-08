export interface PersonalDetails {
  name: string;
  addressLine1: string;
  addressLine2?: string;
  pinCode: string;
}

export interface PlayingPreferences {
  playingStatus: string;
  sportYouLike: string;
}

export interface FeedbackData {
  feedback: string;
}

export interface OnboardingData {
  personalDetails: PersonalDetails;
  playingPreferences: PlayingPreferences;
  feedback: FeedbackData;
}
