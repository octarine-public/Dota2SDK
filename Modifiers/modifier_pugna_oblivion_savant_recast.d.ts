// AUTO-GENERATED - do not edit.
/**
 * On Pugna, one for each spell of his whose cooldown Oblivion Savant cut to `recast_min_cooldown`
 * while it holds a charge (Aghanim's Scepter): its ability is the spell, and it lasts the cooldown
 * the spell had left. Casting the spell again spends a charge; once none is left, each such spell
 * goes back on cooldown until this would have run out.
 */
declare class modifier_pugna_oblivion_savant_recast extends Modifier {
	public get IsPurgable(): boolean
}
