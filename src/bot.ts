import { Client, Message } from 'whatsapp-web.js';
import { SupabaseIntegration } from './integrations/supabase';
import { StudyMaterials } from './features/studyMaterials';
import { PeerConnections } from './features/peerConnections';
import { ResourceSharing } from './features/resourceSharing';

const client = new Client();
const supabase = new SupabaseIntegration();
const studyMaterials = new StudyMaterials();
const peerConnections = new PeerConnections();
const resourceSharing = new ResourceSharing();

client.on('qr', (qr) => {
    console.log('QR RECEIVED', qr);
});

client.on('ready', () => {
    console.log('Client is ready!');
});

client.on('message', async (message: Message) => {
    if (message.body.startsWith('!study')) {
        const response = await studyMaterials.shareLectureNotes();
        message.reply(response);
    } else if (message.body.startsWith('!help')) {
        const response = await peerConnections.requestHelp();
        message.reply(response);
    } else if (message.body.startsWith('!resource')) {
        const response = await resourceSharing.shareArticle();
        message.reply(response);
    }
});

client.initialize();