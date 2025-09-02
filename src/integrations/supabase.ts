import { createClient } from '@supabase/supabase-js';

class SupabaseIntegration {
    private supabaseUrl: string;
    private supabaseKey: string;
    private supabaseClient: any;

    constructor() {
        this.supabaseUrl = process.env.SUPABASE_URL || '';
        this.supabaseKey = process.env.SUPABASE_KEY || '';
        this.supabaseClient = createClient(this.supabaseUrl, this.supabaseKey);
    }

    async uploadFile(bucket: string, filePath: string, file: File) {
        const { data, error } = await this.supabaseClient
            .storage
            .from(bucket)
            .upload(filePath, file);

        if (error) {
            throw new Error(`Error uploading file: ${error.message}`);
        }
        return data;
    }

    async fetchDocuments(bucket: string) {
        const { data, error } = await this.supabaseClient
            .storage
            .from(bucket)
            .list();

        if (error) {
            throw new Error(`Error fetching documents: ${error.message}`);
        }
        return data;
    }
}

export default SupabaseIntegration;