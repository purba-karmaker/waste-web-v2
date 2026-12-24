package com.wasteweb;

import com.sun.net.httpserver.HttpServer;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.net.*;
import java.util.*;
import java.util.concurrent.atomic.AtomicInteger;

public class ProviderCheck {
    public static void main(String[] args) throws Exception {
        var server = HttpServer.create(new InetSocketAddress("127.0.0.1",0),0);
        var json = new ObjectMapper();
        var status = new AtomicInteger(200);
        server.createContext("/", request -> {
            var payload = json.readTree(request.getRequestBody());
            boolean valid = "Bearer test".equals(request.getRequestHeaders().getFirst("Authorization"))
                && payload.at("/messages/1/content").asText().contains("denim");
            var content = json.writeValueAsString(Map.of("ideas",List.of("one","two","three")));
            var body = json.writeValueAsBytes(Map.of("choices",List.of(Map.of("message",Map.of("content",content)))));
            request.sendResponseHeaders(valid ? status.get() : 400,body.length);
            request.getResponseBody().write(body);
            request.close();
        });
        server.start();
        try {
            var app = new WasteWebApplication("test", URI.create("http://127.0.0.1:"+server.getAddress().getPort()));
            var item = new WasteWebApplication.WasteItem("denim","Textiles",2);
            if (!app.analyze(item).ideas().equals(List.of("one","two","three"))) throw new AssertionError();
            status.set(429);
            if (!app.analyze(item).source().equals("Groq rate limit")) throw new AssertionError();
            for (int code : new int[]{400,401,403,404,422,503}) {
                status.set(code);
                var error = app.analyze(item);
                if (!error.source().contains("HTTP "+code) || !error.ideas().isEmpty())
                    throw new AssertionError(code);
            }
            System.out.println("Provider checks passed");
        } finally { server.stop(0); }
    }
}
