// AUTO-GENERATED - do not edit.
/**
 * On the cloud of Shadow Dance (`npc_dota_slark_visual`), which Slark's enemies see while he
 * dances hidden in it. The cloud goes where he does, tick by tick, so it marks him
 * (`Unit.Marker`), and while he is not seen its place is a hint of his (`Unit.HintAt`). The cloud
 * of Depth Shroud bears it too, but stays where it was cast and marks no one.
 */
declare class modifier_slark_shadow_dance_visual extends Modifier {
	public get IsPurgable(): boolean
	public PostDataUpdate(): void
}
