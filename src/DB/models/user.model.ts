


import mongoose , {Types} from "mongoose";
import { GenderEnum, ProviderEnum, RoleEnum } from "../../common/enum/user.enum";
import { email, string } from "zod";

export interface IUser {

    _id: Types.ObjectId,
    firstName : string,
    lastName : string,
    userName : string,
    email : string,
    password : string,
    age : number,
    phone ? : string,
    address? : string,
    gender? : GenderEnum,
    role? : RoleEnum,
    confirmed? : boolean,

    provider?: ProviderEnum,

    createdAt : Date,
    updatedAt : Date,
    changeCredential : Date 


}


const userSchema = new mongoose.Schema<IUser>({

    firstName : {
        type : String ,
        required : true,
        trim:true,
        min : 3,
        max : 20
    },

      lastName : {
        type : String ,
        required : true,
        trim:true,
        min : 3,
        max : 20
    }, 
    
    email : {
        type : String ,
        required : true,
        trim:true,
      
        unique : true
        
    },

      password : {
        type : String ,
        required : true,
       
    },
    
    phone : {
        type : String ,
        trim:true
    },
    
    address : {
        type : String ,
        
        trim:true,
       
    }, 
    
    gender : {
        type : String ,
       enum : GenderEnum,
       default : GenderEnum.male
    },
    
    age : {
        type : Number ,
        required : true,
        trim:true,
        min : 10,
        max : 60
    },
    
     role : {
        type : String ,
       enum : RoleEnum,
       default : RoleEnum.user
    }, 

     provider : {
        type : String ,
       enum : ProviderEnum,
       default : ProviderEnum.system
    }, 
    confirmed : Boolean ,
    changeCredential : Date 

},{
    timestamps : true ,
    strictQuery : true ,
    toJSON : {virtuals : true} ,
    toObject : {virtuals:true}
    
})


userSchema.virtual("userName").get(function(){
    return this.firstName +" " + this.lastName
}).set(function(val : string){
    this.set({firstName : val.split(" ")[0] , lastName : val.split(" ")[1]})
})

const userModel  = mongoose.models.User || mongoose.model<IUser>("User" , userSchema)

export default userModel