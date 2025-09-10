import {NgModule} from "@angular/core";
import {AppComponent} from "./app.component";
import {BrowserModule} from "@angular/platform-browser";
import { ProductModule } from "./product/product.module";
import { HttpClientModule } from "@angular/common/http";
import {RouterOutlet} from "@angular/router";

@NgModule({
  declarations: [AppComponent],
  imports: [BrowserModule, ProductModule, HttpClientModule, RouterOutlet],
  providers: [],
  bootstrap: [AppComponent],
})

export class AppModule { }
