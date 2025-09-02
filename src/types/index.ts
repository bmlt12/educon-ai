export interface User {
    id: string;
    name: string;
    phoneNumber: string;
    email?: string;
}

export interface StudyMaterial {
    id: string;
    title: string;
    type: 'lectureNote' | 'slide' | 'pastQuestion';
    content: string;
    createdBy: User;
}

export interface Resource {
    id: string;
    title: string;
    type: 'article' | 'video' | 'studyTip';
    url: string;
    sharedBy: User;
}