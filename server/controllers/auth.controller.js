import User from "../models/user.model.js"
import jwt from "jsonwebtoken"
export const googleAuth=async (req,res)=>{
try {
    const {idToken} = req.body
    if (typeof idToken !== "string" || !idToken) {
        return res.status(401).json({message: "Sign in with Google"})
    }
    const url = new URL("https://identitytoolkit.googleapis.com/v1/accounts:lookup")
    url.searchParams.set("key", process.env.VITE_FIREBASE_API_KEY)
    const verification = await fetch(url, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({idToken}),
        signal: AbortSignal.timeout(10000)
    })
    const account = verification.ok && (await verification.json()).users?.[0]
    if (!account?.emailVerified || !account.email || account.disabled ||
        !account.providerUserInfo?.some(p => p.providerId === "google.com")) {
        return res.status(401).json({message: "Google sign-in could not be verified"})
    }
    const {email, displayName: name, photoUrl: avatar} = account
    let user=await User.findOne({email})
    if(!user){
      user=await User.create({name,email,avatar})
    }
    const token=await jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:"7d"})

    res.cookie("token",token,{
        httpOnly:true,
        secure:process.env.NODE_ENV === "production",
        sameSite:"strict",
        maxAge:7*24*60*60*1000
    })

    return res.status(200).json(user)
} catch (error) {
    
    return res.status(500).json({message:"Google sign-in unavailable"})
}
}


export const logOut=async (req,res)=>{
try {
     res.clearCookie("token",{
        httpOnly:true,
        secure:process.env.NODE_ENV === "production",
        sameSite:"strict"
    })

    return res.status(200).json({message :"log out successfully"})
} catch (error) {
    return res.status(500).json({message:`log out error ${error}`})
}
}