import java.util.function.Supplier;

//TIP To <b>Run</b> code, press <shortcut actionId="Run"/> or
// click the <icon src="AllIcons.Actions.Execute"/> icon in the gutter.
public class Main {
    public static void main(String[] args) {
        Voiture v= new Voiture();
        Object o = v;
        Supplier<Voiture> s = () -> new Voiture();
        if (o instanceof Voiture){
            System.out.println("COUCOU");
        }
    }
}