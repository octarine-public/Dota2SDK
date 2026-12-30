// AUTO-GENERATED - do not edit.
declare class terrorblade_sunder extends Ability implements IHealthRestore<Unit>, INuke {
	public get RestoresAlly(): boolean
	public get RestoresSelf(): boolean
	public get InstantRestore(): boolean
	/** Sunder sets his health to the other's share: nothing cuts or amplifies it. */
	public get HealIsAmplified(): boolean
	/**
	 * The health it gives `target`, him or an ally it is cast at, up to the share of the one it trades
	 * with: the hero he takes it from (`StatesTargetOf`), or himself for an ally. At least
	 * `hit_point_minimum_pct`; none for one at that share or above.
	 */
	public GetHealthRestore(target: Unit): number
	/** The hero in his cast range with the greatest share of his health: Terrorblade takes it. */
	public StatesTargetOf(caster: Unit): Nullable<Unit>
	public IsHealthRestore(): this is IHealthRestore<Unit>
	/** It takes health off an enemy whose share of it is above Terrorblade's. */
	public IsNuke(): this is INuke
	/**
	 * The health it takes off `target`: Terrorblade's share of his health, no lower than
	 * `hit_point_minimum_pct`, set on it with no resistance weighed; none for a target at or below
	 * that share. It never kills.
	 */
	public GetDamage(target: Unit, context?: IDamageContext): number
	/** The data calls its targets custom: a hero or a creep, as `CanTarget` reads a custom type. */
	public TargetTypeOf(): DOTA_UNIT_TARGET_TYPE
	/** The game refuses it on its caster. */
	public get MayAimAtCaster(): boolean
}
