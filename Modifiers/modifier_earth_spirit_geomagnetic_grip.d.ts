// AUTO-GENERATED - do not edit.
/**
 * Geomagnetic Grip on what Earth Spirit pulls to where he stood as it was cast. A Stone Remnant
 * harms every enemy of his within the ability's radius of its way, once (`ThreatCharge`); an ally
 * pulled harms none.
 */
declare class modifier_earth_spirit_geomagnetic_grip extends Modifier implements IBuff {
	public readonly IsHidden = false
	public readonly BuffModifierName: string
	public IsBuff(): this is IBuff
	public get IsStunDebuff(): boolean
	/**
	 * Where the pull ends at the farthest: on the way to where Earth Spirit stood as the grip went,
	 * a step within the ability's radius of him.
	 */
	public get Goal(): Vector3
}
