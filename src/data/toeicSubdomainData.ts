import rawData from "./toeicSubdomainData.json"

export interface ToeicKitStats {
  lessons: number
  lessons_with_content: number
  lessons_pro: number
  sections: number
  vocab_collections: number
  vocab_lessons: number
  vocab_words: number
  tests: number
  questions: number
  question_groups: number
  dictation_items: number
  grammar_topics: number
  grammar_questions: number
  grammar_games: number
  reading_passages: number
  writing_prompts: number
  blog_posts: number
  lesson_games: number
  media_files: number
  media_audio: number
  media_image: number
}

export interface ToeicKitSection {
  id: string
  parent_id: string | null
  title: string
  description: string | null
  order_index: number
  part_no: number
  lesson_count: number
  free_count: number
}

export interface ToeicKitTestSummary {
  id: string
  title: string
  collection: string
  duration_minutes: number
  question_count: number
  parts: Record<string, number>
}

export interface ToeicKitVocabCollection {
  id: string
  slug: string
  title: string
  level: string | null
  lesson_count: number
  word_count: number
}

export interface ToeicKitGrammarTopic {
  id: string
  slug: string
  title: string
  level: string | null
  category: string | null
}

export interface ToeicKitBlogPost {
  id: string
  slug: string
  title: string
  category: string
  excerpt: string
}

export interface ToeicKitSampleQuestion {
  id: string
  prompt: string
  choices: string[]
  correct_index: number
  explanation: string
}

export interface ToeicKitSampleWord {
  word: string
  pos: string
  ipa: string
  meaning_vi: string
  example_en: string
  example_vi: string
  audio_url: string | null
}

export interface ToeicKitSampleDictation {
  id: string
  part: number
  sentence: string
  tokens: { w: string; blank: boolean }[]
  blanks: { i: number; w: string }[]
  translation_vi: string
  audio_url: string
  audio_start_ms: number
  audio_end_ms: number
}

export interface ToeicSubdomainDataset {
  stats: ToeicKitStats
  sections: ToeicKitSection[]
  tests: ToeicKitTestSummary[]
  vocabCollections: ToeicKitVocabCollection[]
  grammarTopics: ToeicKitGrammarTopic[]
  blogPosts: ToeicKitBlogPost[]
  sampleQuestions: ToeicKitSampleQuestion[]
  sampleWords: ToeicKitSampleWord[]
  sampleDictation: ToeicKitSampleDictation[]
}

export const toeicSubdomainData = rawData as ToeicSubdomainDataset
