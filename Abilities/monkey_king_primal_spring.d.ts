// AUTO-GENERATED - do not edit.
/**
 * Primal Spring: Monkey King channels on his tree, then springs to the point, his damage in
 * proportion to how long he channelled. The point stands marked while he channels; the spring,
 * which may come sooner, is read off his leap.
 */
declare class monkey_king_primal_spring extends Ability implements INuke {
	public IsNuke(): this is INuke
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/** The whole damage, the share he channelled of it while he springs (`SpringShare`). */
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	/**
	 * Of the leap he is in, none for one of Tree Dance. A cast after it lands once channelled, later
	 * than any leap.
	 */
	public TargetsAt(target: Unit, time: number): boolean
	/**
	 * Share of the whole damage his landing deals: of the longest channel, what he channelled before
	 * the leap he is in, 0 for a leap of Tree Dance, 1 with him in no leap.
	 * @example
	 * const lands = spring.AbilityDamage * spring.SpringShare
	 */
	public get SpringShare(): number
	public GetBaseSpeedForLevel(_level: number): number
	/**
	 * The channel: Monkey King leaves the tree once it runs out (`AbilityChannelTime`, 1.75 s),
	 * then flies to the point, so the impact comes the channel and the flight after the cast.
	 */
	public GetBaseActivationDelayForLevel(level: number): number
	/** He may spring at any moment of the channel. */
	public get LetGoSooner(): number
	/**
	 * A circle, not a line: Monkey King springs to the point he channelled at and lands there,
	 * striking around it. Read as a line, the spring would end a radius and the target's hull short
	 * of the point, and the impact would be expected too early.
	 */
	public get SkillShotType(): ESkillShotType
}
