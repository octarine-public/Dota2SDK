// AUTO-GENERATED - do not edit.
declare class vengefulspirit_nether_swap extends Ability implements INuke {
	public IsNuke(): this is INuke
	public GetBaseDamageForLevel(level: number): number
	/** The data calls its targets custom: a unit of either side, read as `CanTarget` reads a custom team. */
	public TargetTeamOf(): DOTA_UNIT_TARGET_TEAM
	/** A hero or a creep, as `CanTarget` reads a custom type. */
	public TargetTypeOf(): DOTA_UNIT_TARGET_TYPE
	/** Nothing of it lies on an enemy: its data marks the barrier it gives her side. */
	public DispellableOf(): SPELL_DISPELLABLE_TYPES
	/** Its target and Vengeful Spirit trade places at once. */
	public get MovesTarget(): boolean
	/** It takes Vengeful Spirit where its target stood. */
	public get MovesCaster(): boolean
	/** Never by an ally hero: he would be left where she stood. */
	public MovesOnto(caster: Unit): Nullable<readonly Unit[]>
	/** The two trade places at `landsAt`: she goes to `toward`, its target to `from`, where she stood. */
	public MotionOn(target: Unit, from: Vector3, toward: Vector3, landsAt: number): Nullable<Motion>
	/** The game refuses it on its caster. */
	public get MayAimAtCaster(): boolean
}
