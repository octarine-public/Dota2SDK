// AUTO-GENERATED - do not edit.
/**
 * The Swarm: a wave of beetles flying to a point, each latching onto the first enemy it meets and
 * biting it for `duration` (16 s), the debuff on that unit. Its cooldown drops to 20 s, and it can
 * be ready again while a unit still carries the bites: cast on that unit, it lays a second swarm
 * where one is enough.
 */
declare class weaver_the_swarm extends Ability implements IDebuff {
	public readonly DebuffModifierName = "modifier_weaver_swarm_debuff"
	public IsDebuff(): this is IDebuff
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	public GetBaseSpeedForLevel(level: number): number
	/** A beetle sets out from anywhere within `spawn_radius` of Weaver. */
	public get StrikeRadius(): number
	/** From the beetle farthest ahead to the last one behind. */
	public PassesFor(hull: number): number
	/** Its beetles all leave at once, and a unit takes one of them. */
	public get WaveSpan(): number
	/** An enemy's beetle passes a unit that carries one already. */
	public TargetsAt(target: Unit, time: number): boolean
	/**
	 * The beetle's attacks after the first, which is the blow: one each `attack_rate` for `duration`,
	 * `damage` each - each takes `armor_reduction` more armor off, the later ones not counted the
	 * stronger; none once the beetle is killed.
	 */
	public DamageOverTime(out: DamageTicks, level: number): boolean
}
