export interface WorkbookTopic {
  /** Stable id, unique across the whole catalogue. */
  id: string;
  /** As printed in the spec, e.g. "4.1", "Topic 3", "Unit 12". */
  number: string;
  name: string;
  subject: "Biology" | "Chemistry" | "Physics" | "Maths" | string;
  /** Short "What's covered" description from the catalogue. */
  covers: string;
  /** Separate Science only (not in Combined Science). */
  separateOnly: boolean;
}

export interface WorkbookCourse {
  slug: string;
  /** Website course page name from the catalogue. */
  name: string;
  examBoard: string;
  qualification: string;
  specCode: string;
  group: "Science" | "Maths" | string;
  tier: string;
  /** Science booklets cover both tiers with Higher-only content flagged. */
  higherOnlyFlagged: boolean;
  topics: WorkbookTopic[];
}
