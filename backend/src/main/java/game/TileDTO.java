package game;

public class TileDTO {
    private int i;
    private int j;
    private int tileScore;
    private String type;
    private String animal;

    public TileDTO(int _i, int _j, int _tileScore, String _type,String _animal) {
        i=_i;
        j=_j;
        tileScore=_tileScore;
        type=_type;
        animal=_animal;
    }

    public TileDTO(){}

    public int getI() { return i; }
    public void setI(int i) { this.i = i; }

    public int getJ() { return j; }
    public void setJ(int j) { this.j = j; }

    public int getTileScore() { return tileScore; }
    public void setTileScore(int tileScore) { this.tileScore = tileScore; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public String getAnimal() { return animal; }
    public void setAnimal(String animal) { this.animal = animal; }
}
