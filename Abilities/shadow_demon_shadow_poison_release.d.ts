// AUTO-GENERATED - do not edit.
/** Shadow Poison Release: the poison on every enemy that bears it bursts as the cast goes off, wherever he is. */
declare class shadow_demon_shadow_poison_release extends Ability implements INuke {
	public DamageTypeOf(): DAMAGE_TYPES
	public IsNuke(): this is INuke
	public GetRawDamage(target: Unit): number
	/** Its blow is told by the poison it bursts (`Modifier.BlowsOnBearer`). */
	public get CountedElsewhere(): boolean
	/** Every enemy that bears the poison (`TargetsAt`), wherever he stands. */
	public get HitsEveryEnemy(): boolean
	/** None on a unit whose poison is not on it by then. */
	public TargetsAt(target: Unit, time: number): boolean
	/** All over the map. */
	public GetCastShapeTimeline(caster: Unit, start: number): IShapeTimeline
}
