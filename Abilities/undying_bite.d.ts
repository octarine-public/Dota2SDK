// AUTO-GENERATED - do not edit.
/**
 * Zombie Bite: Undying lunges `bonus_attack_range` past his attack range and lands an attack
 * `damage` stronger, which turns a hero into a zombie (`modifier_undying_bite_zombie`), silenced,
 * for `zombie_duration`, and heals Undying by what it dealt.
 */
declare class undying_bite extends Ability implements INuke, IHealthRestore<Unit> {
	public get CastRange(): number
	public IsNuke(): this is INuke
	public GetBaseDamageForLevel(level: number): number
	public GetDamage(target: Unit, context?: IDamageContext): number
	/** A hero it bites is silenced: a zombie casts no spell. */
	public get AppliesUnitState(): bigint
	public get RestoresAlly(): boolean
	public get RestoresSelf(): boolean
	public get InstantRestore(): boolean
	public IsHealthRestore(): this is IHealthRestore<Unit>
	/** What the bite takes off the enemy he bites for it (`StatesTargetOf`), no more than that one has. */
	public GetHealthRestore(target: Unit): number
	/** The enemy within the bite's reach it takes the most health off. */
	public StatesTargetOf(caster: Unit): Nullable<Unit>
}
