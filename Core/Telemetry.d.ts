// AUTO-GENERATED - do not edit.
/**
 * One recorded pair: what prediction said, what the game did, the game time of the check and the
 * source it was about, such as a unit index.
 */
interface IPredictionSample {
	/** Name of the sample kind, as `EPredictionSample` spells it. */
	readonly kind: string
	/** Game time the pair was recorded. */
	readonly time: number
	/** What prediction said, in the kind's own unit; 0 for a kind that records only its error. */
	readonly predicted: number
	/** What the game did, in the same unit; 1 or 0 for a kind asking whether something happened. */
	readonly actual: number
	/** What the pair is about as its recorder tagged it, a unit or ability index; -1 for none. */
	readonly source: number
}
/** Error summary of one sample kind; errors are `actual - predicted`. */
interface IPredictionSampleStats {
	/** Pairs summarized: of the kind's newest 4096, those of the source asked for. */
	readonly count: number
	/** Mean of the signed errors; 0 for no pairs. */
	readonly meanError: number
	/** Middle error once sorted, the upper of the two middle ones for an even count; 0 for none. */
	readonly medianError: number
	/** Error at or below which at least 95% of the pairs lie; 0 for no pairs. */
	readonly p95Error: number
	/** Mean of `actual / predicted`, a pair predicting 0 counting as 0; 0 for no pairs. */
	readonly meanRatio: number
}
/** Ring buffers of "predicted → actual" pairs per sample kind, summarized on demand. */
declare class PredictionTelemetry {
	/** Stores one pair tagged with its source; the oldest pair of the kind is dropped past 4096. */
	public Record(kind: EPredictionSample, predicted: number, actual: number, source?: number): void
	/** Error summary per kind, keyed by the kind's name; `source` limits it to one source. */
	public Stats(source?: number): Record<string, IPredictionSampleStats>
	/** The newest `count` pairs of every kind, newest first. */
	public Dump(count?: number): IPredictionSample[]
	/** Drops every pair. */
	public Reset(): void
}
