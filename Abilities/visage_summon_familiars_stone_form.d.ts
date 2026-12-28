// AUTO-GENERATED - do not edit.
/**
 * Stone Form: the familiar roots itself as it is cast
 * (`modifier_visage_summon_familiars_stone_form_precastroot`) and `stun_delay` later stuns the
 * units round it within `stun_radius` for `stun_duration`. Visage carries it hidden and never
 * casts it: his own, `visage_stone_form_self_cast`, has one of them take it.
 */
declare class visage_summon_familiars_stone_form extends Ability {
	/** Visage's goes by a familiar of his. */
	public get NeedsAnchor(): boolean
	public get AppliesUnitState(): bigint
	public GetBaseAOERadiusForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
	public GetBaseActivationDelayForLevel(level: number): number
}
