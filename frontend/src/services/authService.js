import api from "../api/axios";

export const registerUser = async(userData)=>{
  const response = await api.post(
    "/auth/register",
    userData
  )

  return response.data;
};

export const verifyRegistrationOTP = async(otpData)=>{
    const response = await api.post(
        '/auth/verify-otp',
        otpData
    )

    return response.data;
}

export const resendRegistrationOTP = async(emailData)=>{

    const response = await api.post(
        "/auth/resend-otp",
        emailData
    );

    return response.data;
}



export const loginUser = async(data)=>{

    const response = await api.post(
        "/auth/login",
        data
    );

    return response.data;
}


export const getCurrentUser = async()=>{
    const response = await api.get(
        "/auth/me"
    );

    return response.data;
}



export const refreshAccessToken = async()=>{
    const response = await api.post(
        "/auth/refresh"
    );

    return response.data;
}


export const logoutUser = async()=>{
    const response = await api.post(
        '/auth/logout',
    );

    return response.data;
}


export const forgotPassword = async(emailData)=>{

    const response = await api.post(
        '/auth/forgot-password',
        emailData
    );

    return response.data;
}


export const verifyPasswordResetOTP = async(otpData)=>{
    const response = await api.post(
        "/auth/verify-reset-otp",
        otpData
    );
    return response.data;
}



export const resetPassword = async (passwordData)=>{

    const response = await api.post(
        "/auth/reset-password",
        passwordData
    );

    return response.data;
}