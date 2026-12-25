// AUTO-GENERATED - do not edit.
/**
 * Cinder Dash, the Fire spirit's: grabs a unit of either side and drags it `pull_distance` the way
 * the cast's vector points over `pull_duration`, an enemy taking `damage` as it gets there.
 */
declare class brewmaster_fire_pull extends Ability implements INuke {
	public IsNuke(): this is INuke
	/** The damage comes at the end of the pull. */
	public GetBaseActivationDelayForLevel(level: number): number
	public GetBaseDamageForLevel(level: number): number
}
