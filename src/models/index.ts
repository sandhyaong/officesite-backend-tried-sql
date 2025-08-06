import { Url } from "url";

export interface AdminModel {
    fullName? : string;
    email : string;
    password : string;
}

export interface LoginAdminModel {
    email : string;
    password : string;
}

export interface MeetTheTeamModel {
    _id : string;
    Name : string;
    phoneNo : string;
    image? : {
        url : string;
        name : string;
        byteCode : string
    };
}

export interface ErrorObject {
    message?: string | {[k:string]: any};
    status?: number
}

export interface CategoryModel {
    _id?: string;
    name: string;
    status: boolean;
}

export interface GalleryModel{
    _id?: string;
    title: string;
    captions? : string
    description?: string;
    status : boolean;
    hashTags? : string[];
    createdAt : Date;
    updatedAt : Date;

    image? : {
        url : string;
        name : string;
        byteCode : string
    };
    category:{
        _id: string;
        name: string;
        status: boolean;
    } | string;
}