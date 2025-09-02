export class PeerConnections {
    private connections: Map<string, string[]>;

    constructor() {
        this.connections = new Map();
    }

    requestHelp(studentId: string, subject: string): string {
        if (!this.connections.has(subject)) {
            this.connections.set(subject, []);
        }
        this.connections.get(subject)?.push(studentId);
        return `Help requested for ${subject}. Students can connect with each other for assistance.`;
    }

    facilitateGroupChat(subject: string): string {
        const participants = this.connections.get(subject);
        if (!participants || participants.length < 2) {
            return `Not enough participants to facilitate a group chat for ${subject}.`;
        }
        return `Group chat initiated for ${subject} with participants: ${participants.join(', ')}.`;
    }
}