/* eslint-disable max-lines */
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: '17.1';
  };
  public: {
    Tables: {
      careers: {
        Row: {
          alternative_routes: string | null;
          description: string;
          field: string;
          id: string;
          last_verified_at: string;
          published: boolean;
          qualifications: string;
          relevant_subjects: string;
          responsibilities: string;
          source_url: string;
          title: string;
        };
        ComputedFields: never;
        Insert: {
          alternative_routes?: string | null;
          description: string;
          field: string;
          id?: string;
          last_verified_at: string;
          published?: boolean;
          qualifications: string;
          relevant_subjects: string;
          responsibilities: string;
          source_url: string;
          title: string;
        };
        Update: {
          alternative_routes?: string | null;
          description?: string;
          field?: string;
          id?: string;
          last_verified_at?: string;
          published?: boolean;
          qualifications?: string;
          relevant_subjects?: string;
          responsibilities?: string;
          source_url?: string;
          title?: string;
        };
        Relationships: [];
      };
      consent_requests: {
        Row: {
          created_at: string;
          decision: string | null;
          expires_at: string;
          guardian_email: string;
          guardian_name: string;
          id: string;
          learner_id: string;
          token_hash: string;
          used_at: string | null;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          decision?: string | null;
          expires_at?: string;
          guardian_email: string;
          guardian_name: string;
          id?: string;
          learner_id: string;
          token_hash: string;
          used_at?: string | null;
        };
        Update: {
          created_at?: string;
          decision?: string | null;
          expires_at?: string;
          guardian_email?: string;
          guardian_name?: string;
          id?: string;
          learner_id?: string;
          token_hash?: string;
          used_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: 'consent_requests_learner_id_fkey';
            columns: ['learner_id'];
            isOneToOne: false;
            referencedRelation: 'learners';
            referencedColumns: ['id'];
          },
        ];
      };
      goals: {
        Row: {
          career_id: string | null;
          created_at: string;
          id: string;
          learner_id: string;
          status: string;
          target_date: string;
          target_score: number;
          title: string;
          topic_id: string;
        };
        ComputedFields: never;
        Insert: {
          career_id?: string | null;
          created_at?: string;
          id?: string;
          learner_id: string;
          status?: string;
          target_date: string;
          target_score: number;
          title: string;
          topic_id: string;
        };
        Update: {
          career_id?: string | null;
          created_at?: string;
          id?: string;
          learner_id?: string;
          status?: string;
          target_date?: string;
          target_score?: number;
          title?: string;
          topic_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'goals_career_id_fkey';
            columns: ['career_id'];
            isOneToOne: false;
            referencedRelation: 'careers';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'goals_learner_id_fkey';
            columns: ['learner_id'];
            isOneToOne: false;
            referencedRelation: 'learners';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'goals_topic_id_fkey';
            columns: ['topic_id'];
            isOneToOne: false;
            referencedRelation: 'topics';
            referencedColumns: ['id'];
          },
        ];
      };
      learners: {
        Row: {
          age_group: string;
          consent_status: string;
          created_at: string;
          display_name: string;
          grade: number;
          id: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          age_group: string;
          consent_status: string;
          created_at?: string;
          display_name: string;
          grade: number;
          id: string;
          updated_at?: string;
        };
        Update: {
          age_group?: string;
          consent_status?: string;
          created_at?: string;
          display_name?: string;
          grade?: number;
          id?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      lesson_completions: {
        Row: {
          completed_at: string;
          id: string;
          learner_id: string;
          lesson_id: string;
        };
        ComputedFields: never;
        Insert: {
          completed_at?: string;
          id?: string;
          learner_id: string;
          lesson_id: string;
        };
        Update: {
          completed_at?: string;
          id?: string;
          learner_id?: string;
          lesson_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'lesson_completions_learner_id_fkey';
            columns: ['learner_id'];
            isOneToOne: false;
            referencedRelation: 'learners';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'lesson_completions_lesson_id_fkey';
            columns: ['lesson_id'];
            isOneToOne: false;
            referencedRelation: 'lessons';
            referencedColumns: ['id'];
          },
        ];
      };
      lesson_sessions: {
        Row: {
          learner_id: string;
          lesson_id: string;
          practice_submitted_at: string | null;
          started_at: string;
        };
        ComputedFields: never;
        Insert: {
          learner_id: string;
          lesson_id: string;
          practice_submitted_at?: string | null;
          started_at?: string;
        };
        Update: {
          learner_id?: string;
          lesson_id?: string;
          practice_submitted_at?: string | null;
          started_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'lesson_sessions_learner_id_fkey';
            columns: ['learner_id'];
            isOneToOne: false;
            referencedRelation: 'learners';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'lesson_sessions_lesson_id_fkey';
            columns: ['lesson_id'];
            isOneToOne: false;
            referencedRelation: 'lessons';
            referencedColumns: ['id'];
          },
        ];
      };
      lessons: {
        Row: {
          content: string;
          example: string;
          id: string;
          min_study_seconds: number;
          practice_answer: string;
          practice_question: string;
          published: boolean;
          title: string;
          topic_id: string;
          updated_at: string;
        };
        ComputedFields: never;
        Insert: {
          content: string;
          example: string;
          id?: string;
          min_study_seconds?: number;
          practice_answer: string;
          practice_question: string;
          published?: boolean;
          title: string;
          topic_id: string;
          updated_at?: string;
        };
        Update: {
          content?: string;
          example?: string;
          id?: string;
          min_study_seconds?: number;
          practice_answer?: string;
          practice_question?: string;
          published?: boolean;
          title?: string;
          topic_id?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'lessons_topic_id_fkey';
            columns: ['topic_id'];
            isOneToOne: true;
            referencedRelation: 'topics';
            referencedColumns: ['id'];
          },
        ];
      };
      login_attempts: {
        Row: {
          attempted_at: string;
          email_hash: string;
          id: string;
        };
        ComputedFields: never;
        Insert: {
          attempted_at?: string;
          email_hash: string;
          id?: string;
        };
        Update: {
          attempted_at?: string;
          email_hash?: string;
          id?: string;
        };
        Relationships: [];
      };
      questions: {
        Row: {
          correct_option: number;
          id: string;
          option_1: string;
          option_2: string;
          option_3: string;
          option_4: string;
          question_text: string;
          topic_id: string;
        };
        ComputedFields: never;
        Insert: {
          correct_option: number;
          id?: string;
          option_1: string;
          option_2: string;
          option_3: string;
          option_4: string;
          question_text: string;
          topic_id: string;
        };
        Update: {
          correct_option?: number;
          id?: string;
          option_1?: string;
          option_2?: string;
          option_3?: string;
          option_4?: string;
          question_text?: string;
          topic_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'questions_topic_id_fkey';
            columns: ['topic_id'];
            isOneToOne: false;
            referencedRelation: 'topics';
            referencedColumns: ['id'];
          },
        ];
      };
      quiz_attempts: {
        Row: {
          correct_count: number;
          created_at: string;
          id: string;
          learner_id: string;
          score: number;
          submission_id: string;
          topic_id: string;
        };
        ComputedFields: never;
        Insert: {
          correct_count: number;
          created_at?: string;
          id?: string;
          learner_id: string;
          score: number;
          submission_id: string;
          topic_id: string;
        };
        Update: {
          correct_count?: number;
          created_at?: string;
          id?: string;
          learner_id?: string;
          score?: number;
          submission_id?: string;
          topic_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'quiz_attempts_learner_id_fkey';
            columns: ['learner_id'];
            isOneToOne: false;
            referencedRelation: 'learners';
            referencedColumns: ['id'];
          },
          {
            foreignKeyName: 'quiz_attempts_topic_id_fkey';
            columns: ['topic_id'];
            isOneToOne: false;
            referencedRelation: 'topics';
            referencedColumns: ['id'];
          },
        ];
      };
      topics: {
        Row: {
          created_at: string;
          description: string;
          grade: number;
          id: string;
          published: boolean;
          subject: string;
          title: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          description: string;
          grade: number;
          id?: string;
          published?: boolean;
          subject: string;
          title: string;
        };
        Update: {
          created_at?: string;
          description?: string;
          grade?: number;
          id?: string;
          published?: boolean;
          subject?: string;
          title?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      cleanup_login_attempts: {
        Args: Record<PropertyKey, never>;
        Returns: undefined;
      };
      complete_lesson: { Args: { lesson_id: string }; Returns: string };
      expire_overdue_consents: {
        Args: Record<PropertyKey, never>;
        Returns: undefined;
      };
      has_learner_access: { Args: Record<PropertyKey, never>; Returns: boolean };
      quiz_unlocked: {
        Args: { learner: string; topic: string };
        Returns: boolean;
      };
      record_guardian_consent: {
        Args: { p_decision: string; p_token_hash: string };
        Returns: string;
      };
      sast_today: { Args: Record<PropertyKey, never>; Returns: string };
      start_lesson: {
        Args: { lesson_id: string };
        Returns: {
          min_study_seconds: number;
          started_at: string;
        }[];
      };
      submit_practice: {
        Args: { answer: string; lesson_id: string };
        Returns: string;
      };
      topic_level: { Args: { score: number }; Returns: string };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>;

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, 'public'>];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])
    ? (DefaultSchema['Tables'] & DefaultSchema['Views'])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema['Tables'] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema['Tables'] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    keyof DefaultSchema['Enums'] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums']
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums'][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema['Enums']
    ? DefaultSchema['Enums'][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    keyof DefaultSchema['CompositeTypes'] | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes']
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes'][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema['CompositeTypes']
    ? DefaultSchema['CompositeTypes'][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {},
  },
} as const;
