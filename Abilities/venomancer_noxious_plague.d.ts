// AUTO-GENERATED - do not edit.
/**
 * Noxious Plague: a projectile at an enemy that deals `impact_damage` and lays two debuffs on it for
 * `debuff_duration`: `modifier_venomancer_noxious_plague_primary`, damage over time and a slow past
 * any dispel, and `..._contagious`, a dispellable one that spreads the plague to the enemies within
 * `debuff_radius`, who carry `..._secondary`. With Aghanim's Scepter (`mres_reduce`) the primary
 * cuts the target's magic resistance as well, so the nukes after it hit harder.
 */
declare class venomancer_noxious_plague extends Ability implements INuke, IDebuff {
	public readonly DebuffModifierName = "modifier_venomancer_noxious_plague_primary"
	/** The game sends its projectile past any dodge. */
	public get Disjointable(): boolean
	public IsNuke(): this is INuke
	public IsDebuff(): this is IDebuff
	/** With the Scepter the plague cuts the magic resistance of the units it infects (`mres_reduce`). */
	public get IsAmplifier(): boolean
	/** An infected enemy takes more magical damage while the Scepter's cut (`mres_reduce`) is on it. */
	public Amplifies(ability: Ability): boolean
	/**
	 * Cast at an enemy first with the Scepter, the plague cuts its magic resistance by `mres_reduce`
	 * percent (`ResistCutAmplification`), and the magical damage of `ability` after it lands harder
	 * by as much. The impact's own does not, as it lands before the plague. 1 for a target plagued
	 * already, by the primary or a spread: the plague renews.
	 */
	public AmplificationOf(ability: Ability, target: Unit): number
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	/**
	 * `impact_damage` of the plague cast at `target`, or of the one now flying on to it from another
	 * (`ImpactShare`).
	 */
	public GetRawDamage(target: Unit, context?: IDamageContext): number
	/** The impact never kills; the plague's own ticks do. */
	public get BlowSpares(): boolean
	/**
	 * Share of `impact_damage` the plague deals as it flies on from `bearer`: all of it from the unit
	 * it was cast at; from any other `impact_damage_reduce` percent less, all of it without Aghanim's
	 * Scepter, and none from one that is no hero.
	 */
	public ImpactShare(bearer: Nullable<Unit>): number
	/** Notes the unit `projectile`, just thrown, flies at when it is Venomancer's own. */
	public Thrown(projectile: TrackingProjectile): void
	/**
	 * The plague after its impact: `damage_per_second` percent of the unit's maximum health a
	 * second over each `damage_tick_rate`, the first as it lands, the last as it ends
	 * (`debuff_duration`).
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
